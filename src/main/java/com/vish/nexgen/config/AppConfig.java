package com.vish.nexgen.config;

import org.glassfish.jersey.server.ResourceConfig;

public class AppConfig extends ResourceConfig {
    public AppConfig(){
        packages("com.vish.nexgen.controller");
        packages("com.vish.nexgen.middleware");
        register(org.glassfish.jersey.media.multipart.MultiPartFeature.class);
    }
}
